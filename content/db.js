/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The small shop used by every SQL lesson and problem. */
window.DB_SQL = `
CREATE TABLE customers(customer_id INTEGER PRIMARY KEY, name TEXT, city TEXT, age INTEGER, signup_date TEXT, email TEXT);
CREATE TABLE products(product_id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL);
CREATE TABLE orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, amount REAL, status TEXT);
CREATE TABLE order_items(order_id INTEGER, product_id INTEGER, quantity INTEGER);
CREATE TABLE employees(emp_id INTEGER PRIMARY KEY, name TEXT, department TEXT, salary INTEGER, manager_id INTEGER);
CREATE TABLE logins(customer_id INTEGER, login_date TEXT);
CREATE TABLE events(customer_id INTEGER, event TEXT, event_date TEXT);
INSERT INTO customers VALUES
(1,'Ana','Austin',34,'2026-01-05','ana@site.org'),(2,'Ravi','Houston',28,'2026-01-20','ravi@mail.com'),(3,'Mei','Austin',41,'2026-02-02',NULL),
(4,'Omar','Dallas',17,'2026-02-14','omar@mail.com'),(5,'Sofia','Houston',52,'2026-03-01','sofia@site.org'),(6,'Leo','Austin',23,'2026-03-18',NULL),
(7,'Priya','Dallas',37,'2026-04-04','priya@mail.com'),(8,'Noah','Houston',29,'2026-01-28','noah@site.org'),(9,'Lucia','Austin',45,'2026-02-20','lucia@mail.com'),
(10,'Kofi','Dallas',31,'2026-03-09',NULL),(11,'Yuki','Seattle',26,'2026-03-22','yuki@site.org'),(12,'Tom','Seattle',63,'2026-04-15','tom@mail.com');
INSERT INTO products VALUES (1,'Notebook','Stationery',5),(2,'Lamp','Home',30),(3,'Headphones','Tech',80),(4,'Keyboard','Tech',60),(5,'Mug','Home',12),(6,'Pen set','Stationery',9),(7,'Desk mat','Home',25),(8,'Webcam','Tech',70);
INSERT INTO orders VALUES
(101,1,'2026-01-10',85,'paid'),(102,2,'2026-01-25',30,'paid'),(103,1,'2026-02-03',60,'paid'),(104,3,'2026-02-10',12,'refund'),(105,5,'2026-03-05',160,'paid'),
(106,1,'2026-03-06',5,'paid'),(107,2,'2026-03-15',72,'paid'),(108,6,'2026-04-01',80,'paid'),(109,3,'2026-04-09',90,'paid'),(110,5,'2026-04-20',24,'refund'),(111,2,'2026-04-22',60,'paid'),
(112,8,'2026-02-01',70,'paid'),(113,8,'2026-02-15',18,'paid'),(114,9,'2026-02-25',130,'paid'),(115,9,'2026-03-10',25,'paid'),(116,10,'2026-03-12',60,'paid'),
(117,1,'2026-04-11',70,'paid'),(118,8,'2026-04-18',30,'refund'),(119,9,'2026-04-27',80,'paid'),(120,10,'2026-04-29',9,'paid'),(121,11,'2026-03-25',140,'paid'),
(122,11,'2026-04-13',25,'paid'),(123,6,'2026-05-02',34,'paid'),(124,1,'2026-05-05',12,'paid'),(125,2,'2026-05-09',100,'paid'),(126,3,'2026-05-11',60,'paid'),
(127,9,'2026-05-16',45,'paid'),(128,5,'2026-05-19',70,'paid'),(129,8,'2026-05-21',80,'paid'),(130,11,'2026-05-24',5,'refund'),(131,1,'2026-06-02',150,'paid'),
(132,10,'2026-06-06',72,'paid'),(133,2,'2026-06-10',30,'paid'),(134,9,'2026-06-12',60,'paid'),(135,3,'2026-06-18',25,'paid'),(136,6,'2026-06-20',80,'paid'),
(137,11,'2026-06-21',70,'paid'),(138,5,'2026-06-25',90,'paid'),(139,8,'2026-06-28',12,'paid'),(140,1,'2026-06-30',60,'refund');
INSERT INTO order_items VALUES
(101,3,1),(101,1,1),(102,2,1),(103,4,1),(104,5,1),(105,3,2),(106,1,1),(107,4,1),(107,5,1),(108,3,1),(109,2,3),(110,5,2),(111,4,1),
(112,8,1),(113,6,2),(114,8,1),(114,4,1),(115,7,1),(116,4,1),(117,8,1),(118,2,1),(119,3,1),(120,6,1),(121,3,1),(121,4,1),(122,7,1),(123,7,1),(123,6,1),
(124,5,1),(125,8,1),(125,2,1),(126,4,1),(127,6,5),(128,8,1),(129,3,1),(130,1,1),(131,3,1),(131,8,1),(132,4,1),(132,5,1),(133,2,1),(134,4,1),(135,7,1),
(136,3,1),(137,8,1),(138,2,3),(139,5,1),(140,4,1);
INSERT INTO employees VALUES (1,'Dana','Data',150000,NULL),(2,'Eli','Data',120000,1),(3,'Fay','Data',120000,1),(4,'Gus','Data',95000,2),(5,'Hana','Sales',110000,1),(6,'Ivan','Sales',90000,5),(7,'Jun','Sales',85000,5),(8,'Kai','Ops',70000,1);
INSERT INTO logins VALUES
(1,'2026-05-01'),(1,'2026-05-02'),(1,'2026-05-02'),(1,'2026-05-03'),(1,'2026-05-07'),(1,'2026-05-08'),
(2,'2026-05-02'),(2,'2026-05-04'),(2,'2026-05-06'),
(3,'2026-05-03'),(3,'2026-05-04'),(3,'2026-05-05'),(3,'2026-05-06'),(3,'2026-05-06'),(3,'2026-05-07'),
(5,'2026-05-01'),(5,'2026-05-02'),(9,'2026-05-05'),(9,'2026-05-06'),(9,'2026-05-07'),(11,'2026-05-08');
INSERT INTO events VALUES
(1,'visit','2026-05-01'),(1,'cart','2026-05-01'),(1,'purchase','2026-05-05'),(2,'visit','2026-05-02'),(2,'cart','2026-05-04'),(2,'purchase','2026-05-09'),
(3,'visit','2026-05-03'),(3,'visit','2026-05-07'),(3,'cart','2026-05-07'),(3,'purchase','2026-05-11'),(4,'visit','2026-05-03'),(5,'visit','2026-05-01'),(5,'cart','2026-05-02'),
(6,'visit','2026-05-02'),(6,'cart','2026-05-02'),(6,'purchase','2026-05-02'),(7,'visit','2026-05-06'),(8,'visit','2026-05-20'),(8,'cart','2026-05-21'),(8,'purchase','2026-05-21'),
(9,'visit','2026-05-05'),(9,'cart','2026-05-06'),(10,'visit','2026-05-09'),(11,'visit','2026-05-08'),(11,'cart','2026-05-10'),(12,'visit','2026-05-12');
`;
