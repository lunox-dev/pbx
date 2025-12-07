# Asterisk Config Builder (PBX Flow)

A modern, visual configuration builder for Asterisk PBX. Manage your extensions, queues, IVRs, and PJSIP endpoints through an intuitive user interface and visualize your call flow dynamically.

## Features

- **Visual Call Flow Builder**: See how your calls route through IVRs, Queues, and Ring Groups in a real-time diagram.
- **PJSIP Configuration**: Easily manage endpoints, AORs, and authentication details.
- **Dial Plan Management**: specialized editors for Extensions, Queues, IVRs, and more.
- **Project Management**: Save and load your configurations as JSON project files.
- **Config Export**: Generate and export standard Asterisk configuration files (`.conf`) directly from the UI.

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

- **Node.js**: Version 18 or later is recommended.
- **Code Editor**: VS Code or similar.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/asterisk-config-builder.git
    cd asterisk-config-builder/pbx-flow
    ```

2.  **Install dependencies**:

    This project supports both **pnpm** and **npm**.

    Using **pnpm** (recommended):
    ```bash
    pnpm install
    ```

    Using **npm**:
    ```bash
    npm install
    ```

### Running the Application

Start the development server:

Using **pnpm**:
```bash
pnpm dev
```

Using **npm**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

To create a production build:

```bash
pnpm build
# or
npm run build
```

Then start the production server:

```bash
pnpm start
# or
npm start
```

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **State Management**: Zustand
- **Visualization**: React Flow
