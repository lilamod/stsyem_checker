
## 🚀 Quick Start

### Prerequisites
- **Python 3.8+** (for system utility)
- **Node.js 16+** and **npm** (for backend)
- **MongoDB 5.0+** (database)
- **Git** (for cloning repository)


### 2. Backend Setup
cd backend
npm install
npm run dev

The backend will start on `http://localhost:4000`

### 3. System Utility Setup
cd utility
python -m pip install -r requirements.txt
python setup.py install

## To install all the side packages
pip install -e .

### Running the Utility
system-utility check

# Start background daemon
system-utility daemon start

# Stop background daemon
system-utility daemon stop

# Check daemon status
system-utility daemon status

### Platform-Specific Installation

#### Windows
# Install as Windows service
pyinstaller --onefile --name "SystemUtilityChecker" --add-data "utility/.env;." .\utility\main.py

### 4. Run frontend
cd frontend
npm install


