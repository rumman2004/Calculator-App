export const colors = {
    light: {
        // Background & Surfaces
        background: '#E8EAF6', // Material Indigo 50
        surface: '#E8EAF6',
        surfaceElevated: '#FFFFFF',

        // Text
        text: '#1A237E', // Material Indigo 900
        secondaryText: '#5C6BC0', // Material Indigo 400

        // Neumorphic Shadows
        shadowLight: '#FFFFFF',
        shadowDark: '#C5CAE9', // Material Indigo 100
        shadowInner: 'rgba(197, 202, 233, 0.5)',

        // Material UI Accent Colors
        primary: '#3F51B5', // Material Indigo 500
        primaryDark: '#303F9F', // Material Indigo 700
        accent: '#7C4DFF', // Material Deep Purple A200
        accentDark: '#651FFF', // Material Deep Purple A400
        accentText: '#FFFFFF',

        // Operator & Special Buttons
        operator: '#7C4DFF',
        operatorSurface: '#EDE7F6', // Material Deep Purple 50

        // Scientific Mode
        scientific: '#00BFA5', // Material Teal A700
        scientificSurface: '#E0F2F1', // Material Teal 50

        // Error & Warning
        error: '#F44336', // Material Red 500
        warning: '#FF9800', // Material Orange 500
        success: '#4CAF50', // Material Green 500

        // History Panel
        historyBg: '#FFFFFF',
        historyHover: '#F5F5F5',
        historyBorder: '#E0E0E0',

        // 3D Effects
        highlight: 'rgba(255, 255, 255, 0.9)',
        lowlight: 'rgba(0, 0, 0, 0.1)',

        // Display
        displayBg: '#FFFFFF',
        displayBorder: '#E8EAF6',
    },
    dark: {
        // Background & Surfaces
        background: '#121212', // Material Dark Background
        surface: '#1E1E1E',
        surfaceElevated: '#2C2C2C',

        // Text
        text: '#FFFFFF',
        secondaryText: '#B0B0B0',

        // Neumorphic Shadows (Dark)
        shadowLight: '#2A2A2A',
        shadowDark: '#0A0A0A',
        shadowInner: 'rgba(10, 10, 10, 0.5)',

        // Material UI Accent Colors (Dark Theme)
        primary: '#536DFE', // Material Indigo A200
        primaryDark: '#3D5AFE', // Material Indigo A400
        accent: '#FF6E40', // Material Deep Orange A200
        accentDark: '#FF3D00', // Material Deep Orange A400
        accentText: '#000000',

        // Operator & Special Buttons
        operator: '#FF6E40',
        operatorSurface: '#2C2C2C',

        // Scientific Mode
        scientific: '#64FFDA', // Material Teal A200
        scientificSurface: '#1E1E1E',

        // Error & Warning
        error: '#FF5252', // Material Red A200
        warning: '#FFAB40', // Material Orange A200
        success: '#69F0AE', // Material Green A200

        // History Panel
        historyBg: '#1E1E1E',
        historyHover: '#2C2C2C',
        historyBorder: '#333333',

        // 3D Effects
        highlight: 'rgba(255, 255, 255, 0.15)',
        lowlight: 'rgba(0, 0, 0, 0.5)',

        // Display
        displayBg: '#1E1E1E',
        displayBorder: '#2C2C2C',
    }
};

// Material Design Elevation Shadows
export const elevations = {
    1: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.18,
        shadowRadius: 1.0,
        elevation: 1,
    },
    2: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.20,
        shadowRadius: 1.41,
        elevation: 2,
    },
    4: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
    },
    6: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
    8: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,
        elevation: 8,
    },
};