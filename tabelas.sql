USE api_crud;

CREATE TABLE ecommerce (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome_completo VARCHAR(50) NOT NULL,
  data_nascimento DATE NOT NULL,
  cpf VARCHAR(50) NOT NULL,
  endereco VARCHAR(50) NOT NULL
);

SELECT * FROM ecommerce;