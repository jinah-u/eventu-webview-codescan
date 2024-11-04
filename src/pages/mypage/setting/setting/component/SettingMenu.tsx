import { Divider, List, ListItem, ListItemButton, ListItemText, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';

export const MenuList = styled(List)`
  padding: 0;
`;

export const MenuWrapper = styled(ListItem)`
  padding: 0;
  .Mui-disabled {
    opacity: 1 !important;
  }
`;

export const MenuButton = styled(ListItemButton)`
  padding: 20px;
  :hover {
    background-color: unset;
  }
`;

export const MenuText = styled(ListItemText)`
  display: flex;
  justify-content: space-between;
  .MuiListItemText-primary {
    color: ${eventUColor.black90};
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
  }
  .MuiListItemText-secondary {
    color: ${eventUColor.black60};
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
  }
`;

export const MenuDivider = styled(Divider)`
  margin: 0;
  color: ${eventUColor.black6};
  border-color: ${eventUColor.black6};
`;

export interface Props {
  title: string;
  secondary?: string;
  path?: string;
  onClick?: (path: string) => void;
}

export const MenuItem = (props: Props) => {
  return (
    <>
      <MenuWrapper>
        <MenuButton
          onClick={() => props.onClick && props.onClick(props.path || '')}
          divider
          autoFocus={false}
          focusRipple={false}
          disabled={!props.onClick}>
          <MenuText primary={props.title} secondary={props.secondary} />
        </MenuButton>
      </MenuWrapper>
    </>
  );
};
