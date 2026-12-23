import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { Logo } from 'src/components/logo';

// ----------------------------------------------------------------------

export function Footer({ layoutQuery = 'md', sx, ...other }) {
    const renderInfo = () => (
        <>
            <Logo />
            <Typography
                variant="body2"
                sx={{ maxWidth: 360, color: 'text.secondary' }}>
                The starting point for your next project based on
                easy-to-customize Material-UI © helps you build apps faster and
                better.
            </Typography>
        </>
    );

    const renderTop = () => (
        <Container
            sx={{
                pt: 10,
                pb: { xs: 5, md: 10 },
            }}>
            <Grid
                container
                spacing={3}
                sx={{ justifyContent: { md: 'space-between' } }}>
                <Grid
                    size={{ xs: 12, md: 5, lg: 4 }}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: { xs: 3, md: 5 },
                    }}>
                    <Box
                        sx={[
                            (theme) => ({ ...blockStyles(theme, layoutQuery) }),
                            { gap: 3 },
                        ]}>
                        {renderInfo()}
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );

    const renderBottom = () => (
        <Container
            sx={{
                py: 3,
                gap: 2.5,
                display: 'flex',
                textAlign: 'center',
                color: 'text.secondary',
                justifyContent: 'space-between',
                flexDirection: { xs: 'column', md: 'row' },
            }}>
            <Typography variant="caption"> © All rights reserved.</Typography>

            <Box
                component="span"
                sx={{
                    gap: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                <Link variant="caption" color="inherit">
                    Help center
                </Link>
                <Box
                    sx={{
                        width: 3,
                        height: 3,
                        opacity: 0.4,
                        borderRadius: '50%',
                        bgcolor: 'currentColor',
                    }}
                />
                <Link variant="caption" color="inherit">
                    Terms of service
                </Link>
            </Box>
        </Container>
    );

    return (
        <Box
            component="footer"
            sx={[
                (theme) => ({
                    borderTop: `solid 1px ${theme.vars.palette.divider}`,
                }),
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
            {...other}>
            {renderTop()}
            <Divider />
            {renderBottom()}
        </Box>
    );
}

// ----------------------------------------------------------------------

const blockStyles = (theme, layoutQuery) => ({
    gap: 2,
    display: 'flex',
    textAlign: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    [theme.breakpoints.up(layoutQuery)]: {
        textAlign: 'left',
        alignItems: 'flex-start',
    },
});
