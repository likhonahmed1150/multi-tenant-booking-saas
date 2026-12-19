
    CREATE TABLE IF NOT EXISTS  users(
        id SERIAL PRIMARY KEY , 
        email  VARCHAR(255) NOT NULL UNIQUE,
        username VARCHAR(100) NOT NULL UNIQUE,
        password_hash TEXT NOT NULL ,
        role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (role IN('customer','owner','staff')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS restaurants (
        id SERIAL PRIMARY KEY ,
        owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(200) NOT NULL,
        address TEXT NOT NULL,
        phone VARCHAR(20),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );