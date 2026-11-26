import * as React from "react";
import { PropTypes } from "prop-types";
import { Select as BaseSelect, selectClasses } from "@mui/base/Select";
import { Option as BaseOption, optionClasses } from "@mui/base/Option";
import { styled } from "@mui/system";
import UnfoldMoreRoundedIcon from "@mui/icons-material/UnfoldMoreRounded";
import { CssTransition } from "@mui/base/Transitions";
import { PopupContext } from "@mui/base/Unstable_Popup";
import { wilayes } from "../AlgerianWilayes";
import { reducerContext } from "../reducers/main-reducer";
import { useContext } from "react";
// Redux
import { useSelector, useDispatch } from "react-redux";
import { handleChangeSelectCity } from "../app_redux/features/prayer_slice";

export default function SelectCity() {
  
  const prayerStates = useSelector((state) => {
    return state.prayer;
  });
  const dispatch = useDispatch();
  const handleChange = (event, newValue) => {
    if (newValue !== null) {
      const findCity = wilayes.find((item) => item.id == newValue);
      dispatch(handleChangeSelectCity(findCity));
    }
  };
  return (
    <Select defaultValue={16} onChange={handleChange}>
      {wilayes.map((w) => {
        return (
          <Option key={w.id} value={w.code}>
            {w.ar_name}
          </Option>
        );
      })}
    </Select>
  );
}

const Select = React.forwardRef(function CustomSelect(props, ref) {
  const slots = {
    root: StyledButton,
    listbox: AnimatedListbox,
    popup: Popup,
    ...props.slots,
  };

  return <BaseSelect {...props} ref={ref} slots={slots} />;
});

Select.propTypes = {
  /**
   * The components used for each slot inside the Select.
   * Either a string to use a HTML element or a component.
   * @default {}
   */
  slots: PropTypes.shape({
    listbox: PropTypes.elementType,
    popup: PropTypes.elementType,
    root: PropTypes.elementType,
  }),
};

const blue = {
  100: "#DAECFF",
  200: "#99CCF3",
  400: "#3399FF",
  500: "#007FFF",
  600: "#0072E5",
  700: "#0059B2",
  900: "#003A75",
};

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};

const Button = React.forwardRef(function Button(props, ref) {
  const { ownerState, ...other } = props;
  return (
    <button type="button" {...other} ref={ref}>
      {other.children}
      <UnfoldMoreRoundedIcon />
    </button>
  );
});

Button.propTypes = {
  children: PropTypes.node,
  ownerState: PropTypes.object.isRequired,
};

const StyledButton = styled(Button, { shouldForwardProp: () => true })(
  ({ theme }) => `
  font-family: 'Amiri', sans-serif;
  font-size: 1rem;
  font-weight:900;
  box-sizing: border-box;
  min-width: 200px;
  margin-left:0px !important;
  padding-right: 40px;
  padding-block: 7px !important;
  border-radius: 8px;
  text-align: right;
  line-height: 1.5;
  z-index:9999;
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
  position: relative;
  box-shadow: 0 2px 4px ${
    theme.palette.mode === "dark" ? "rgba(0,0,0, 0.5)" : "rgba(0,0,0, 0.05)"
  };
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 120ms;

  &.${selectClasses.focusVisible} {
    outline: 0;
    border-color: ${blue[400]};
    box-shadow: 0 0 0 3px ${theme.palette.mode === "dark" ? blue[700] : blue[200]};
  }

  & > svg {
    font-size: 1rem;
    position: absolute;
    height: 100%;
    top: 0;
    right: 10px;
  }
  `,
);

const Listbox = styled("ul")(
  ({ theme }) => `
  font-family: 'Amiri', sans-serif;
  font-size: 0.9rem;
  box-sizing: border-box;
  padding: 4px;
  margin: 5px 0;
  min-width: 200px;
  height:200px;
  border-radius: 12px;
  overflow: auto;
  outline: 0;
  z-index:1000;
  background: ;  
  backdrop-filter: blur(20px);
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
  color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  box-shadow: 0 2px 4px rgba(0,0,0, 0.05);
  
  .closed & {
    opacity: 0;
    transform: scale(0.95, 0.8);
    transition: opacity 200ms ease-in, transform 200ms ease-in;
  }

  
  .open & {
    opacity: 1;
    transform: scale(1, 1);
    transition: opacity 100ms ease-out, transform 100ms cubic-bezier(0.43, 0.29, 0.37, 1.48);
  }

  .placement-top & {
    transform-origin: bottom;
  }

  .placement-bottom & {
    transform-origin: top;
  }
  `,
);

const AnimatedListbox = React.forwardRef(function AnimatedListbox(props, ref) {
  const { ownerState, ...other } = props;
  const popupContext = React.useContext(PopupContext);

  if (popupContext == null) {
    throw new Error(
      "The `AnimatedListbox` component cannot be rendered outside a `Popup` component",
    );
  }

  const verticalPlacement = popupContext.placement.split("-")[0];

  return (
    <CssTransition
      className={`placement-${verticalPlacement}`}
      enterClassName="open"
      exitClassName="closed"
    >
      <Listbox {...other} ref={ref} />
    </CssTransition>
  );
});

AnimatedListbox.propTypes = {
  ownerState: PropTypes.object.isRequired,
};
const Option = styled(BaseOption)(
  ({ theme }) => `
  list-style: none;
  font-size:0.95  rem;
  padding: 4px;
  padding-right:6px !important;
  border-radius: 8px;
  cursor: default;
  margin-bottom:4px;
  color:#fff;
  &:last-of-type {
    border-bottom: none;
  }

  &.${optionClasses.selected} {
    background-color:#ddd;
    color: blue[900];
  }

  &.${optionClasses.highlighted} {
    background-color: ;
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  }

  &:focus-visible {
    outline: 3px solid ${theme.palette.mode === "dark" ? blue[600] : blue[200]};
  }
  
  &.${optionClasses.highlighted}.${optionClasses.selected} {
    background-color:#ddd ;
    color: ${theme.palette.mode === "dark" ? blue[100] : blue[900]};
  }

  &.${optionClasses.disabled} {
    color: ${theme.palette.mode === "dark" ? grey[700] : grey[400]};
  }

  &:hover:not(.${optionClasses.disabled}) {
    background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[100]};
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  }
  `,
);

const Popup = styled("div")`
  z-index: 9999;
`;
