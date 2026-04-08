# Calendar

A professional, highly interactive React calendar application designed to mimic a physical paper calendar hanging on a wall.

## Application Flow

The application provides a seamless experience for managing monthly notes and schedules with a nature-inspired aesthetic.

1.  **Hanging Visuals**: The calendar appears as if suspended by a pin and strings, featuring realistic spirals and 3D paper-like interactions.
2.  **Monthly Hero Sections**: Each month features a beautiful nature-themed image that slowly pans and zooms to create an atmospheric depth.
3.  **Navigation**: Users can navigate between months by clicking the navigation arrows on the hero image or by dragging the bottom corners of the page to trigger a 3D flip animation.
4.  **Notes Management**: 
    *   **Monthly Notes**: The left sidebar within the calendar shows notes specific to the current month.
    *   **All Notes Sidebar**: A global sidebar accessible via the hamburger menu shows all notes across all months.
5.  **Dynamic Themes**: The application extracts colors from the current month's image to dynamically update its theme, ensuring a cohesive visual experience. Users can also manually select from a list of predefined light and dark themes.

## How to Use

*   **Adding a Note**: Click on any date in the calendar grid to open the note creation modal.
*   **Selecting a Range**: Click and drag across multiple dates to select a range and add a note covering those dates.
*   **Flipping Months**: Drag the lifted bottom-right or bottom-left corners of the calendar to flip to the next or previous month.
*   **Managing Notes**: Hover over a note in the sidebar to reveal a delete icon for easy removal.
*   **Theme Selection**: Use the dropdown menu in the top-right corner to switch between different nature-inspired themes.

## Local Setup and Running

To run this project locally, follow these steps:

### Prerequisites

*   Node.js (version 16 or higher)
*   npm or yarn

### Installation

1.  Clone the repository to your local machine.
2.  Navigate to the project directory in your terminal.
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Application

1.  Start the development server:
    ```bash
    npm run dev
    ```
2.  Open your browser and navigate to the local server address (usually `http://localhost:5173`).

### Building for Production

To create a production-ready build:
```bash
npm run build
```
The optimized files will be generated in the `dist` folder.
