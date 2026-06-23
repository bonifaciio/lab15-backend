const recoverableDbErrors = ['ETIMEDOUT', 'EAI_AGAIN', 'ECONNREFUSED', 'ENOTFOUND'];

exports.getDbErrorCode = (error) => error?.original?.code || error?.parent?.code || error?.code;

exports.isRecoverableDbError = (error) => recoverableDbErrors.includes(exports.getDbErrorCode(error));
