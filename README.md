# NovaMart — Full-Stack E-commerce CRUD Starter

A responsive e-commerce admin/catalog starter with:
- Frontend: React + Vite
- Backend: Python + FastAPI
- Database: MySQL
- CRUD: create, read, update and delete products

## 1. Requirements
- Python 3.10+
- Node.js 18+
- MySQL 8+

## 2. Create the MySQL database
Open MySQL Workbench or the MySQL command line and run:

```sql
CREATE DATABASE novamart;
```

## 3. Start the backend
Open a terminal in the `backend` folder.

Windows PowerShell:
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set your MySQL username and password:
```env
DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/novamart
```

Start FastAPI:
```powershell
uvicorn app.main:app --reload
```

Backend API: http://127.0.0.1:8000  
Interactive API docs: http://127.0.0.1:8000/docs

The products table is created automatically when the backend starts.

## 4. Start the frontend
Open a second terminal in the `frontend` folder:

```powershell
npm install
npm run dev
```

Open the URL shown by Vite, usually http://localhost:5173.

## 5. Try the CRUD features
- Add Product: create a product in the form.
- Edit: select Edit on a product, change its details and save.
- Delete: select Delete and confirm.
- Search: filter the product list by name or category.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | List products |
| GET | `/api/products/{id}` | Read one product |
| POST | `/api/products` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

## Notes
- This is an educational starter project, not a production-ready store.
- It includes product/catalog CRUD, not checkout, payments, customer accounts or order fulfilment.
- Change the development CORS origin in `backend/app/main.py` if your frontend uses a different port.
- Never commit your real database password. Keep `.env` private.
