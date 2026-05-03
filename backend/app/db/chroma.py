import chromadb
from chromadb.utils import embedding_functions

# Persistent client
client = chromadb.PersistentClient(path="./chroma_db")

# Embedding function
embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

# Collection
collection = client.get_or_create_collection(
    name="knowledge_base",
    embedding_function=embedding_function
)