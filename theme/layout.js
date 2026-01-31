import { Dimensions } from 'react-native';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

export const layout = {
    window: {
        width,
        height,
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },
    buttonSize: width / 4 - 20,
    smallButtonSize: width / 5 - 16,
    isSmallDevice: width < 375,
    borderRadius: {
        sm: 12,
        md: 18,
        lg: 25,
        xl: 30,
        round: 999,
    },
    // Material Design Spacing Scale
    materialSpacing: {
        xxs: 2,
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        xxl: 32,
        xxxl: 48,
    },
};