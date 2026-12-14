"use client";

import React, { useState } from "react";
import { Accordion } from "@heroui/react";
import { ArrowDown2 } from "iconsax-react";
import { twMerge } from "tailwind-merge";

import { AccordionItemsType, IconOption } from "@/types/global";

export type AccordionProps = {
  items: AccordionItemsType[];
  className?: string;
  summeryClassName?: string;
  detailClassName?: string;
  ExpandMoreIconComponent?: IconOption["icon"];
  showExpandIcon?: boolean;
};

const IAccordion = ({
  items,
  className,
  summeryClassName,
  detailClassName,
  ExpandMoreIconComponent = ArrowDown2,
  showExpandIcon = true,
}: AccordionProps) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const handleExpandChange = (
    panel: string,
    isExpanded: boolean,
    onExpandPanel?: AccordionItemsType["onExpandPanel"],
  ) => {
    setExpanded(isExpanded ? new Set([panel]) : new Set());

    onExpandPanel?.(null as unknown as React.SyntheticEvent, isExpanded, panel);
  };

  return (
    <Accordion
      className="border-placeholder_dark w-full rounded-3xl border"
      // hideSeparator
    >
      {items.map((item) => {
        const isExpanded = expanded.has(item.panel);

        return (
          <Accordion.Item
            key={`I-Accordion-item-${item.id}`}
            id={item.panel}
            isExpanded={isExpanded}
            onExpandedChange={(nextExpanded) =>
              handleExpandChange(item.panel, nextExpanded, item.onExpandPanel)
            }
            className={twMerge(
              "relative rounded-[20px] shadow-none",
              className,
            )}
          >
            <Accordion.Heading>
              <Accordion.Trigger
                aria-controls={item.ariaControl}
                id={item.panelHeaderId}
                className={twMerge(
                  "flex min-h-0 w-full items-center justify-between p-0",
                  summeryClassName,
                )}
              >
                {item.summary}

                {showExpandIcon && (
                  <Accordion.Indicator
                    className={twMerge(
                      "absolute top-0.75 right-4 transition-transform duration-200 ease-in-out",
                      isExpanded ? "rotate-180" : "rotate-0",
                    )}
                  >
                    <ExpandMoreIconComponent
                      size={40}
                      variant="Bold"
                      color="currentColor"
                    />
                  </Accordion.Indicator>
                )}
              </Accordion.Trigger>
            </Accordion.Heading>

            <Accordion.Panel>
              <Accordion.Body
                className={twMerge("flex justify-center p-0", detailClassName)}
              >
                {item.detail}
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        );
      })}
    </Accordion>
  );
};

export default IAccordion;
