import Alert from '@mui/material/Alert';
import { useBoolean } from 'minimal-shared/hooks';
import { Logo } from 'src/components/logo';

import { Footer } from './footer';
import { HeaderSection } from './header-section';
import { LayoutSection } from './layout-section';
import { MainSection } from './main-section';
import { MenuButton } from './menu-button';
import { NavDesktop } from './nav/desktop';
import { NavMobile } from './nav/mobile';

const navData = [
    { title: 'Home', path: '/' },
    { title: 'Tours', path: '/tours' },
    { title: 'About', path: '/about' },
    { title: 'Contact', path: '/contact' },
];

// ----------------------------------------------------------------------

function MainLayout({ sx, cssVars, children, slotProps, layoutQuery = 'md' }) {
    const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

    const renderHeader = () => {
        const headerSlots = {
            topArea: (
                <Alert
                    severity="info"
                    sx={{ display: 'none', borderRadius: 0 }}>
                    This is an info Alert.
                </Alert>
            ),
            leftArea: (
                <>
                    {/** @slot Nav mobile */}
                    <MenuButton
                        onClick={onOpen}
                        sx={(theme) => ({
                            mr: 1,
                            ml: -1,
                            [theme.breakpoints.up(layoutQuery)]: {
                                display: 'none',
                            },
                        })}
                    />
                    <NavMobile data={navData} open={open} onClose={onClose} />

                    {/** @slot Logo */}
                    <Logo />
                </>
            ),
            centerArea: (
                <NavDesktop
                    data={navData}
                    sx={(theme) => ({
                        display: 'none',
                        [theme.breakpoints.up(layoutQuery)]: {
                            display: 'flex',
                        },
                    })}
                />
            ),
        };

        return (
            <HeaderSection
                layoutQuery={layoutQuery}
                {...slotProps?.header}
                slots={{ ...headerSlots, ...slotProps?.header?.slots }}
                slotProps={slotProps?.header?.slotProps}
                sx={slotProps?.header?.sx}
            />
        );
    };

    const renderFooter = () => <Footer layoutQuery={layoutQuery} />;

    const renderMain = () => (
        <MainSection {...slotProps?.main}>{children}</MainSection>
    );

    return (
        <LayoutSection
            /** **************************************
             * @Header
             *************************************** */
            headerSection={renderHeader()}
            /** **************************************
             * @Footer
             *************************************** */
            footerSection={renderFooter()}
            /** **************************************
             * @Styles
             *************************************** */
            cssVars={cssVars}
            sx={sx}>
            {renderMain()}
        </LayoutSection>
    );
}

export default MainLayout;
