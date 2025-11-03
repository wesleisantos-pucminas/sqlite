import Database from './DbServices';

// Buscar todos os gastos
export const getGastos = async () => {
  console.log('getGastos:');
  const db = await Database.getConnection();

  try {
    const results = await db.getAllAsync(
      'SELECT * FROM gastos ORDER BY data DESC'
    );
    console.log('Gastos encontrados:', results);
    return results; // já retorna como array de objetos
  } catch (error) {
    console.error('Erro ao buscar gastos:', error);
    return [];
  }
};

export const insertGasto = async (param) => {
  const db = await Database.getConnection();

  try {
    const result = await db.runAsync(
      'INSERT INTO gastos (tipo, data, preco, quantidade, odometro) VALUES (?, ?, ?, ?, ?)',
      [param.tipo, param.data, param.preco, param.quantidade, param.odometro]
    );
    console.log('Registro inserido. ID:', result.lastInsertRowId);
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Erro ao inserir gasto:', error);
    throw error;
  }
};

// Deletar gasto pelo ID
export const deleteGasto = async (id) => {
  const db = await Database.getConnection();

  try {
    const result = await db.runAsync('DELETE FROM gastos WHERE id = ?', [id]);
    console.log(
      `Gasto com ID ${id} deletado. Linhas afetadas:`,
      result.changes
    );
    return result.changes; // número de linhas removidas
  } catch (error) {
    console.error('Erro ao deletar gasto:', error);
    throw error;
  }
};

export const updateGasto = async (param) => {
  const db = await Database.getConnection();

  // Garantir que a query não receba 'undefined', que pode quebrar a camada nativa
  const parameters = [
    param.tipo ?? null,
    param.data ?? null,
    param.preco ?? null,
    param.quantidade ?? null,
    param.odometro ?? null,
    param.id, // O ID é crucial, deve ser verificado antes da chamada
  ];

  // Verificação de segurança (opcional, mas recomendado)
  if (!param.id) {
    throw new Error('ID do gasto não fornecido para alteração.');
  }

  try {
    const result = await db.runAsync(
      `update gastos set tipo=?, data=?, preco=?, quantidade=?, odometro=? where id=?`,
      parameters
    );

    console.log(
      `Gasto com ID ${param.id} alterado. Linhas afetadas:`,
      result.changes
    );
    return result.changes;
  } catch (error) {
    console.error('Erro fatal ao alterar gasto (Native DB Error):', error);
    // Sugestão: adicione um alert ou feedback para o usuário
    throw error;
  }
};
