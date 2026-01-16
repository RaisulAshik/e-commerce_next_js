"use client";

import { KeyboardArrowDown, GridView, Search as SearchIcon } from "@mui/icons-material";
import { Box, Button, InputBase, Popper, Grow, Paper, ClickAwayListener } from "@mui/material";
import { useState, useRef } from "react";
import CategoryDropdown from "./CategoryDropdown";
export function SearchBar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  return (
    <Box
      ref={anchorRef}
      sx={{
        display: { xs: "none", md: "flex" }, alignItems: "center", bgcolor: "white",
        border: "1px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden",
        width: 700, maxWidth: "100%",
      }}
    >
      <Button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        sx={{
          px: 2, py: 1.5, borderRadius: 0, borderRight: "1px solid", borderColor: "divider",
          color: "text.primary", textTransform: "none", minWidth: 160, justifyContent: "space-between",
          "&:hover": { bgcolor: "grey.50" },
        }}
        endIcon={<KeyboardArrowDown />}
        startIcon={<GridView sx={{ fontSize: 18, color: "error.main" }} />}
      >
        All Categories
      </Button>
      <InputBase placeholder="Search for Products & Categories" sx={{ flex: 1, px: 2, py: 1, fontSize: "0.875rem" }} />
      <Button sx={{ bgcolor: "error.main", color: "white", borderRadius: 0, px: 3, py: 1.5, minWidth: 50, "&:hover": { bgcolor: "error.dark" } }}>
        <SearchIcon />
      </Button>
      <Popper open={isDropdownOpen} anchorEl={anchorRef.current} placement="bottom-start" transition sx={{ zIndex: 1300 }}>
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <Paper>
              <ClickAwayListener onClickAway={() => setIsDropdownOpen(false)}>
                <Box><CategoryDropdown onClose={() => setIsDropdownOpen(false)} /></Box>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </Box>
  );
}

export default SearchBar;
