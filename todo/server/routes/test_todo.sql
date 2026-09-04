DROP TABLE IF EXISTS task;

CREATE TABLE task (
    id serial primary key,
    description varchar(255) not null
);

INSERT INTO task (description) values ('My test task');
INSERT INTO task (description) values ('My other test task');