import React, { createContext, useContext, useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const TabsContext = createContext(null);

function useTabsContext(componentName) {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error(`${componentName} must be used within Tabs`);
  }
  return context;
}

export function Tabs({ value, defaultValue, onValueChange, className, children, ...props }) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const baseId = useId();

  const contextValue = useMemo(
    () => ({
      value: currentValue,
      baseId,
      setValue: (nextValue) => {
        if (value === undefined) {
          setInternalValue(nextValue);
        }
        onValueChange?.(nextValue);
      },
    }),
    [baseId, currentValue, onValueChange, value]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={className} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, ...props }) {
  return (
    <div
      role="tablist"
      className={cn("inline-flex items-center gap-2 rounded-md bg-slate-100 p-1", className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, value, onClick, ...props }) {
  const { value: activeValue, setValue, baseId } = useTabsContext("TabsTrigger");
  const valueAsString = String(value);
  const isActive = String(activeValue) === valueAsString;
  const tabId = `${baseId}-tab-${valueAsString}`;
  const panelId = `${baseId}-panel-${valueAsString}`;

  return (
    <button
      type="button"
      role="tab"
      data-state={isActive ? "active" : "inactive"}
      data-value={valueAsString}
      aria-selected={isActive}
      aria-controls={panelId}
      id={tabId}
      tabIndex={isActive ? 0 : -1}
      className={cn("rounded-md px-3 py-1.5 text-sm font-medium", className)}
      onClick={(event) => {
        setValue(value);
        onClick?.(event);
      }}
      onKeyDown={(event) => {
        const tabList = event.currentTarget.closest('[role="tablist"]');
        if (!tabList) return;

        const tabs = Array.from(tabList.querySelectorAll('[role="tab"]:not([disabled])'));
        const currentIndex = tabs.indexOf(event.currentTarget);
        if (currentIndex === -1 || tabs.length === 0) return;

        let nextIndex = null;

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setValue(value);
          return;
        }

        if (nextIndex === null) return;

        event.preventDefault();
        const nextTab = tabs[nextIndex];
        const nextValue = nextTab.getAttribute("data-value");

        nextTab.focus();
        if (nextValue !== null) {
          setValue(nextValue);
        }
      }}
      {...props}
    />
  );
}

export function TabsContent({ className, value, ...props }) {
  const { value: activeValue, baseId } = useTabsContext("TabsContent");
  const valueAsString = String(value);

  if (String(activeValue) !== valueAsString) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${valueAsString}`}
      aria-labelledby={`${baseId}-tab-${valueAsString}`}
      tabIndex={0}
      className={className}
      {...props}
    />
  );
}
