import { createTheme } from '@mui/material/styles';

import { components } from './components';
import { customShadows } from './custom-shadows';
import { mixins } from './mixins';
import { opacity } from './opacity';
import { palette } from './palette';
import { shadows } from './shadows';
import { themeConfig } from './theme-config';
import { typography } from './typography';

const theme = createTheme({
    colorSchemes: {
        light: {
            palette: palette.light,
            shadows: shadows.light,
            customShadows: customShadows.light,
            opacity,
        },
        dark: {
            palette: palette.dark,
            shadows: shadows.dark,
            customShadows: customShadows.dark,
            opacity,
        },
    },
    mixins,
    components,
    typography,
    shape: { borderRadius: 8 },
    direction: themeConfig.direction,
    cssVariables: themeConfig.cssVariables,
});

export default theme;
