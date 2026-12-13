/**
 * FabricMenuButton — trigger + FabricMenu compound.
 *
 * An IconButton (or any `trigger` element) wrapped in an optional Tooltip, opening a FabricMenu on
 * click. Manages its own open state, or pass `open` and `onClose` to control it. Renders items via `FabricMenu`'s declarative
 * `items` prop, or arbitrary `children`.
 *
 * Use it for the common "⋮ more actions" button. If you already have your own
 * trigger and anchor state, use `FabricMenu` directly.
 *
 * @example
 * ```tsx
 * <FabricMenuButton
 *   icon={<MoreVertIcon />}
 *   tooltip="Row actions"
 *   items={[
 *     { label: 'Duplicate', onClick: duplicate },
 *     { label: 'Delete',    onClick: remove },
 *   ]}
 * />
 * ```
 */

import MoreVertIcon from "@fabric-kit/icons/MoreVert";
import { Box, IconButton, type IconButtonProps } from "@mui/material";
import React, { memo, type ReactNode, useCallback, useId, useMemo, useRef, useState } from "react";
import { FabricMenu, type FabricMenuItem, type FabricMenuProps } from "../FabricMenu";
import { FabricTooltip } from "../FabricTooltip";

export type { FabricMenuItem };

export interface FabricMenuButtonProps
  extends Omit<Partial<FabricMenuProps>, "anchorEl" | "open" | "onClose" | "children"> {
  /** Content of the trigger. Defaults to `<MoreVertIcon />`. Ignored when `trigger` is set. */
  icon?: ReactNode;
  /** Fully-custom trigger element. Overrides `icon`. Receives no injected props — consumer wires onClick via `onOpen`. */
  trigger?: ReactNode;
  /** Tooltip on the trigger. It also names the default icon button, unless `triggerButtonProps` has an `aria-label`. */
  tooltip?: string;
  /** IconButton props (size, color, etc.) forwarded to the default trigger. Ignored when `trigger` is set. */
  triggerButtonProps?: Omit<
    IconButtonProps,
    "onClick" | "aria-controls" | "aria-haspopup" | "aria-expanded"
  >;
  /** `sx` applied to the wrapping Box that receives the click. */
  wrapperSx?: object;
  /** The menu's items. Choosing one closes the menu, unless `open` is controlled. With `children`, close it yourself. */
  items?: FabricMenuItem[];
  /** Menu children (rendered when `items` is omitted). */
  children?: ReactNode;
  /** `data-testid` on the trigger element. */
  testId?: string;
  /** Controlled open state. Pass `onClose` too; the menu still anchors to the trigger. */
  open?: boolean;
  /** Called when the menu should close. Required when `open` is controlled. */
  onClose?: FabricMenuProps["onClose"];
  /** Called after the trigger opens the menu. */
  onOpen?: (event: React.MouseEvent<HTMLElement>) => void;
  /** Disables the trigger. */
  disabled?: boolean;
}

function FabricMenuButtonImpl({
  icon,
  trigger,
  tooltip,
  triggerButtonProps,
  wrapperSx,
  items,
  children,
  testId,
  open: controlledOpen,
  onClose,
  onOpen,
  disabled,
  ...menuProps
}: FabricMenuButtonProps) {
  const menuId = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (!isControlled) setInternalOpen(true);
      onOpen?.(event);
    },
    [isControlled, onOpen],
  );

  const handleClose = useCallback<NonNullable<FabricMenuProps["onClose"]>>(
    (event, reason) => {
      if (!isControlled) setInternalOpen(false);
      onClose?.(event, reason);
    },
    [isControlled, onClose],
  );

  // Choosing an item closes the menu, as in FabricButton's menu. A controlled menu is closed by
  // the app, usually in the item's own handler.
  const resolvedItems = useMemo(
    () =>
      items?.map((item) => ({
        ...item,
        onClick: (event: React.MouseEvent<HTMLLIElement>) => {
          item.onClick?.(event);
          if (!isControlled) setInternalOpen(false);
        },
      })),
    [items, isControlled],
  );

  // The menu anchors to the trigger, so a controlled menu opened from elsewhere (a shortcut,
  // another button) still appears beside it.
  const triggerNode = trigger ? (
    <Box
      ref={triggerRef}
      onClick={disabled ? undefined : handleClick}
      data-testid={testId}
      sx={{
        display: "inline-flex",
        cursor: disabled ? "not-allowed" : "pointer",
        ...wrapperSx,
      }}
    >
      {trigger}
    </Box>
  ) : (
    <IconButton
      ref={triggerRef as React.Ref<HTMLButtonElement>}
      onClick={handleClick}
      disabled={disabled}
      data-testid={testId}
      aria-label={tooltip}
      aria-controls={open ? menuId : undefined}
      aria-haspopup="true"
      aria-expanded={open ? "true" : undefined}
      size="small"
      {...triggerButtonProps}
      sx={{ ...wrapperSx, ...triggerButtonProps?.sx }}
    >
      {icon ?? <MoreVertIcon />}
    </IconButton>
  );

  // A disabled button gets no pointer events, so its tooltip needs a wrapper to listen on.
  const wrappedTrigger = !tooltip ? (
    triggerNode
  ) : disabled ? (
    <FabricTooltip title={tooltip}>
      <span>{triggerNode}</span>
    </FabricTooltip>
  ) : (
    <FabricTooltip title={tooltip}>{triggerNode}</FabricTooltip>
  );

  return (
    <>
      {wrappedTrigger}
      <FabricMenu
        id={menuId}
        anchorEl={open ? triggerRef.current : null}
        open={open}
        onClose={handleClose}
        items={resolvedItems}
        {...menuProps}
      >
        {children}
      </FabricMenu>
    </>
  );
}

FabricMenuButtonImpl.displayName = "FabricMenuButton";

export const FabricMenuButton = memo(FabricMenuButtonImpl);
