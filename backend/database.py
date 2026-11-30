import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from config import DATABASE_URL, BASE_DIR

logger = logging.getLogger("VoiceSaathi.Database")

engine = None
DB_TYPE = "sqlite"

# 1. Try PostgreSQL if configured
if DATABASE_URL and ("postgresql" in DATABASE_URL or "postgres" in DATABASE_URL):
    try:
        # Fix potential postgres:// schema string from hosting providers
        pg_url = DATABASE_URL
        if pg_url.startswith("postgres://"):
            pg_url = pg_url.replace("postgres://", "postgresql://", 1)

        test_engine = create_engine(pg_url, pool_pre_ping=True, connect_args={"connect_timeout": 3})
        with test_engine.connect() as conn:
            pass
        engine = test_engine
        DB_TYPE = "postgresql"
        logger.info("[✓] Successfully connected to PostgreSQL database.")
    except Exception as e:
        logger.warning(f"[!] PostgreSQL connection failed ({e}). Falling back to local SQLite.")

# 2. SQLite local database fallback for instant zero-config startup
if engine is None:
    sqlite_path = BASE_DIR / "voicesaathi.db"
    sqlite_url = f"sqlite:///{sqlite_path}"
    engine = create_engine(sqlite_url, connect_args={"check_same_thread": False})
    DB_TYPE = "sqlite"
    logger.info(f"[✓] Initialized SQLite local database: {sqlite_path}")

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
