import sqlite3
import os

DB_PATH = os.path.join("database", "agrimitra.db")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


# ==========================
# Create Tables
# ==========================

def create_tables():

    conn = get_connection()
    cursor = conn.cursor()

    # Users Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fullname TEXT NOT NULL,
        mobile TEXT UNIQUE NOT NULL,
        state TEXT NOT NULL,
        language TEXT NOT NULL,
        password TEXT NOT NULL
    )
    """)

    # Expenses Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS expenses(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mobile TEXT NOT NULL,
        category TEXT NOT NULL,
        amount REAL NOT NULL,
        date TEXT NOT NULL
    )
    """)

    conn.commit()
    conn.close()


# ==========================
# Register User
# ==========================

def register_user(fullname, mobile, state, language, password):

    conn = get_connection()
    cursor = conn.cursor()

    try:

        cursor.execute("""
        INSERT INTO users(fullname,mobile,state,language,password)
        VALUES(?,?,?,?,?)
        """, (
            fullname,
            mobile,
            state,
            language,
            password
        ))

        conn.commit()
        return True

    except sqlite3.IntegrityError:
        return False

    finally:
        conn.close()


# ==========================
# Login User
# ==========================

def login_user(mobile, password):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM users
        WHERE mobile=? AND password=?
    """, (
        mobile,
        password
    ))

    user = cursor.fetchone()

    conn.close()

    return user


# ==========================
# Get User Details
# ==========================

def get_user(mobile):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM users
        WHERE mobile=?
    """, (mobile,))

    user = cursor.fetchone()

    conn.close()

    return user


# ==========================
# Update User Details
# ==========================

def update_user(mobile, fullname, state, language):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE users
        SET
            fullname=?,
            state=?,
            language=?
        WHERE mobile=?
    """, (
        fullname,
        state,
        language,
        mobile
    ))

    conn.commit()

    success = cursor.rowcount > 0

    conn.close()

    return success


# ==========================
# Add Expense
# ==========================

def add_expense(mobile, category, amount, date):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO expenses(
            mobile,
            category,
            amount,
            date
        )
        VALUES(?,?,?,?)
    """, (
        mobile,
        category,
        amount,
        date
    ))

    conn.commit()
    conn.close()


# ==========================
# Get Expenses
# ==========================

def get_expenses(mobile):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM expenses
        WHERE mobile=?
        ORDER BY id DESC
    """, (mobile,))

    expenses = cursor.fetchall()

    conn.close()

    return expenses


# ==========================
# Delete Expense
# ==========================

def delete_expense(expense_id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM expenses
        WHERE id=?
    """, (expense_id,))

    conn.commit()
    conn.close()