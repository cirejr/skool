CREATE TYPE status AS ENUM('interested', 'confirmed', 'paid');

CREATE TABLE users(
    id uuid PRIMARY KEY DEFAULT uuidv7(),
    password_hash TEXT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE prospects (
    id uuid PRIMARY KEY DEFAULT uuidv7(),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone TEXT ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE formations(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title TEXT NOT NULL,
    price NUMERIC(8,2) NOT NULL
);

CREATE TABLE registrations (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    prospect_id uuid NOT NULL REFERENCES prospects(id),
    formation_id INT NOT NULL REFERENCES formations(id),
    status STATUS NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ,
    UNIQUE(prospect_id, formation_id)
);
ALTER TABLE registrations ALTER COLUMN status SET DEFAULT 'interested';

ALTER TABLE formations ADD COLUMN slug TEXT NOT NULL;

CREATE UNIQUE INDEX CONCURRENTLY formation_slug ON formations(id);

ALTER TABLE formations ADD CONSTRAINT uq_slug
UNIQUE USING INDEX formation_slug;
