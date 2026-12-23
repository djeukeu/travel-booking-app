import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { Logo } from 'src/components/logo';
import { Scrollbar } from 'src/components/scrollbar';
import { usePathname } from 'src/hooks';

import { Nav, NavUl } from '../components';
import { NavList } from './nav-mobile-list';

// ----------------------------------------------------------------------

export function NavMobile({ data, open, onClose, slots, sx }) {
    const pathname = usePathname();

    useEffect(() => {
        if (open) {
            onClose();
        }
    }, [pathname]);

    return (
        <Drawer
            open={open}
            onClose={onClose}
            slotProps={{
                paper: {
                    sx: [
                        {
                            display: 'flex',
                            flexDirection: 'column',
                            width: 'var(--layout-nav-mobile-width)',
                        },
                        ...(Array.isArray(sx) ? sx : [sx]),
                    ],
                },
            }}>
            {slots?.topArea ?? (
                <Box
                    sx={{
                        pt: 3,
                        pb: 2,
                        pl: 2.5,
                        display: 'flex',
                    }}>
                    <Logo />
                </Box>
            )}

            <Scrollbar fillContent>
                <Nav
                    sx={{
                        pb: 3,
                        display: 'flex',
                        flex: '1 1 auto',
                        flexDirection: 'column',
                    }}>
                    <NavUl>
                        {data.map((list) => (
                            <NavList key={list.title} data={list} />
                        ))}
                    </NavUl>
                </Nav>
            </Scrollbar>
        </Drawer>
    );
}
