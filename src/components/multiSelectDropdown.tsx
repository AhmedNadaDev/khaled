'use client';
import * as Popover from '@radix-ui/react-popover';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Switch from '@radix-ui/react-switch';
import { Check } from 'lucide-react';
import React from 'react';

type Technology = {
    id: string;
    name: string;
};

type SelectedTech = {
    id: string;
    name: string;
    key: string,
    requestLimit: number;
    isUnlimited: boolean;
};

export default function MultiSelectDropdown({
    options,
    selected,
    onChange,
}: {
    options: Technology[];
    selected: SelectedTech[];
    onChange: (val: SelectedTech[]) => void;
}) {
    const toggleValue = (value: any) => {
        const exists = selected.find((item) => item.id === value.id);
        if (exists) {
            onChange(selected.filter((item) => item.id !== value.id));
        } else {
            onChange([
                {
                    id: value.id,
                    requestLimit: 0,
                    isUnlimited: false,
                    key: value.key,
                    name: value.name,
                },
                ...selected
            ]);
        }
    };

    const updateTech = (id: string, data: Partial<Omit<SelectedTech, "id">>) => {
        onChange(
            selected.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        ...data,
                        requestLimit: data.isUnlimited ? 0 : item.requestLimit,
                    }
                    : item
            )
        );
    };

    const selectedNames = options
        .filter((opt) => selected.some((s) => s.id === opt.id))
        .map((opt) => opt.name);

    return (
        <div className="w-full">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Select Technologies</label>
            <Popover.Root>
                <Popover.Trigger asChild>
                    <button
                        className="w-full mt-1 text-start px-3 py-2 border border-gray-300 rounded-md bg-white text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        type="button"
                    >
                        <span className={selectedNames.length > 0 ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400'}>
                            {selectedNames.length > 0 ? selectedNames.join(', ') : 'Select technologies...'}
                        </span>
                    </button>
                </Popover.Trigger>
                <Popover.Portal>
                    <Popover.Content
                        align="start"
                        sideOffset={5}
                        className="z-[9999] w-[400px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 shadow-md rounded-md p-2 space-y-3"
                    >
                        {options.map((item) => {
                            const selectedItem = selected.find((s) => s.id === item.id);
                            const isChecked = !!selectedItem;

                            return (
                                <div key={item.id} className="flex flex-col gap-2">
                                    <div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                        <Checkbox.Root
                                            className="w-4 h-4 border border-gray-300 dark:border-gray-600 rounded flex items-center justify-center bg-white dark:bg-gray-700 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                                            checked={isChecked}
                                            onCheckedChange={() => toggleValue(item)}
                                            id={item.id}
                                        >
                                            <Checkbox.Indicator>
                                                <Check className="w-3 h-3 text-white" />
                                            </Checkbox.Indicator>
                                        </Checkbox.Root>
                                        <label htmlFor={item.id} className="text-sm text-gray-700 dark:text-gray-200 cursor-pointer">
                                            {item.name}
                                        </label>
                                    </div>
                                </div>
                            );
                        })}
                    </Popover.Content>
                </Popover.Portal>
            </Popover.Root>
        </div>
    );
}
