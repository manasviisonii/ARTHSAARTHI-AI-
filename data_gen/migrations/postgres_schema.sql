-- migrations/postgres_schema.sql
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  name TEXT,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profiles (
  id SERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(user_id),
  payload JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS computations (
  id SERIAL PRIMARY KEY,
  computation_id TEXT UNIQUE NOT NULL,
  user_id TEXT,
  inputs JSONB,
  outputs JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
