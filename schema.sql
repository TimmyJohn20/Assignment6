DROP TABLE IF EXISTS resources;
 
CREATE TABLE resources (
    id        SERIAL PRIMARY KEY,
    name      TEXT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT false
);
 
INSERT INTO resources (name, completed) VALUES
    ('First Item', false),
    ('Second Item', true);