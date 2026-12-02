SELECT 'CREATE DATABASE appcpj_cms' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'appcpj_cms')\gexec
SELECT 'CREATE DATABASE appcpj_comment' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'appcpj_comment')\gexec
SELECT 'CREATE DATABASE appcpj_analytics' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'appcpj_analytics')\gexec
SELECT datname FROM pg_database WHERE datname LIKE 'appcpj_%';
