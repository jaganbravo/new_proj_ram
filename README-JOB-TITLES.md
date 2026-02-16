# Job Titles & Grades CRUD Application

Angular + PrimeNG frontend with C# ASP.NET Core Web API and SQL Server in Docker.

## Tech Stack

- **Frontend**: Angular 18 + PrimeNG
- **Backend**: C# ASP.NET Core 8 Web API + Entity Framework Core
- **Database**: SQL Server 2022 (Docker)

### Tables

**Grades**
| Column     | Type         |
|------------|--------------|
| grade_id   | INT (PK)     |
| min_salary | DECIMAL      |
| mid_salary | DECIMAL      |
| max_salary | DECIMAL      |
| lti        | DECIMAL      |
| sti        | DECIMAL      |

**Job Titles**
| Column       | Type     |
|--------------|----------|
| job_title_id | INT (PK) |
| job_title    | NVARCHAR |
| job_code     | NVARCHAR (unique) |
| grade_id     | INT (FK → Grades) |

## Quick Start

### 1. Start SQL Server

```bash
docker-compose up -d
```

Wait ~15–20 seconds for SQL Server to be ready.

### 2. Start C# API

```bash
cd api
dotnet run
```

API: http://localhost:5000

### 3. Start Angular App

```bash
cd angular-app
npm install
ng serve
```

App: http://localhost:4200

## API Endpoints

### Grades
- `GET /api/grades` - List all
- `GET /api/grades/{id}` - Get one
- `POST /api/grades` - Create
- `PUT /api/grades/{id}` - Update
- `DELETE /api/grades/{id}` - Delete

### Job Titles
- `GET /api/job-titles` - List all (with grade salary info)
- `GET /api/job-titles/{id}` - Get one
- `POST /api/job-titles` - Create
- `PUT /api/job-titles/{id}` - Update
- `DELETE /api/job-titles/{id}` - Delete

## Notes

- Create at least one **Grade** before adding **Job Titles**.
- Job codes must be unique.
- Deleting a grade fails if any job titles reference it.
- API returns JSON with snake_case property names.
