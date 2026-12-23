import GlobalStyles from '@mui/material/GlobalStyles';
import { styled } from '@mui/material/styles';
import { mergeClasses } from 'minimal-shared/utils';

import { layoutClasses } from './classes';
import { layoutSectionVars } from './css-vars';

// ----------------------------------------------------------------------

export function LayoutSection({
    sx,
    cssVars,
    children,
    footerSection,
    headerSection,
    className,
    ...other
}) {
    const inputGlobalStyles = (
        <GlobalStyles
            styles={(theme) => ({
                body: { ...layoutSectionVars(theme), ...cssVars },
            })}
        />
    );

    return (
        <>
            {inputGlobalStyles}

            <LayoutRoot
                id="root__layout"
                className={mergeClasses([layoutClasses.root, className])}
                sx={sx}
                {...other}>
                {headerSection}
                {children}
                {footerSection}
            </LayoutRoot>
        </>
    );
}

// ----------------------------------------------------------------------

const LayoutRoot = styled('div')``;
