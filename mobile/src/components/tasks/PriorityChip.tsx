import React from 'react';
import { Chip } from 'react-native-paper';

const priorityColors: Record<string, string> = {
  Low: '#4caf50',
  Medium: '#2196f3',
  High: '#ff9800',
  Critical: '#f44336',
};

export default function PriorityChip({ priority }: { priority: string }) {
  const color = priorityColors[priority] ?? '#9e9e9e';
  return (
    <Chip compact style={{ backgroundColor: color + '20' }} textStyle={{ color, fontSize: 11 }}>
      {priority}
    </Chip>
  );
}
