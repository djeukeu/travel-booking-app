import { useRef, useEffect, useCallback } from 'react';

import { useBoolean } from 'minimal-shared/hooks';
import { isActiveLink, isExternalLink } from 'minimal-shared/utils';
import { usePathname } from 'src/hooks';

import { Nav, NavLi, NavUl, NavDropdown } from '../components';
import { NavItem } from './nav-desktop-item';
import { NavSubList } from './nav-desktop-sub-list';

// ----------------------------------------------------------------------

export function NavList({ data, sx, ...other }) {
    const pathname = usePathname();
    const navItemRef = useRef(null);

    const isActive = isActiveLink(pathname, data.path, !!data.children);
    const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

    const mainList = data?.children?.filter(
        (list) => list.subheader !== 'Common'
    );
    const commonList = data?.children?.find(
        (list) => list.subheader === 'Common'
    );

    useEffect(() => {
        if (open) {
            onClose();
        }
    }, [pathname]);

    const handleOpenMenu = useCallback(() => {
        if (data.children) {
            onOpen();
        }
    }, [data.children, onOpen]);

    const renderNavItem = () => (
        <NavItem
            ref={navItemRef}
            // slots
            path={data.path}
            title={data.title}
            // state
            open={open}
            active={isActive}
            // options
            hasChild={!!data.children}
            externalLink={isExternalLink(data.path)}
            // action
            onMouseEnter={handleOpenMenu}
            onMouseLeave={onClose}
        />
    );

    const renderDropdown = () =>
        !!data.children && (
            <NavDropdown
                open={open}
                onMouseEnter={handleOpenMenu}
                onMouseLeave={onClose}>
                <Nav>
                    <NavUl sx={{ gap: { xs: 3, lg: 5 }, flexDirection: 'row' }}>
                        {mainList?.map((list) => (
                            <NavSubList
                                key={list.subheader}
                                subheader={list.subheader}
                                coverUrl={list.coverUrl}
                                items={list.items}
                            />
                        ))}

                        {commonList && (
                            <NavSubList
                                subheader={commonList.subheader}
                                items={commonList.items}
                            />
                        )}
                    </NavUl>
                </Nav>
            </NavDropdown>
        );

    return (
        <NavLi sx={sx} {...other}>
            {renderNavItem()}
            {renderDropdown()}
        </NavLi>
    );
}
