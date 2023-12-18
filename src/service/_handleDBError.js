const ServiceError = require('../core/serviceError');

const handleDBError = (error) => {
  const { code = '', sqlMessage } = error;
  console.error('Database Error Code:', code);
  console.error('SQL Message:', sqlMessage);

  if (code === 'ER_DUP_ENTRY') {
    switch (true) {
      case sqlMessage.includes('idx_book_name_unique'):
        return ServiceError.validationFailed(
          'A book with this name already exists'
        );
      case sqlMessage.includes('idx_user_email_unique'):
        return ServiceError.validationFailed(
          'There is already a user with this email address'
        );
      default:
        return ServiceError.validationFailed('This item already exists');
    }
  }

  if (code.startsWith('ER_NO_REFERENCED_ROW')) {
    switch (true) {
      case sqlMessage.includes('fk_collection_user'):
        return ServiceError.notFound('This user does not exist');
      case sqlMessage.includes('fk_collection_book'):
        return ServiceError.notFound('This book does not exist');
    }
  }
  if (code === 'ER_PARSE_ERROR' && sqlMessage.includes('for key')) {
    // Customize this message according to your requirements
    return ServiceError.notFound('The specified book ID does not exist');
  }
  // Return error because we don't know what happened
  return ServiceError.validationFailed('An unexpected database error occurred');
};

module.exports = handleDBError;
