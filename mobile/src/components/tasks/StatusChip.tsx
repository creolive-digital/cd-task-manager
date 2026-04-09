import React from 'react';
import { Chip } from 'react-native-paper';

const statusColors: Record<string, string> = {
  Todo: '#9e9e9e',
  InProgress: '#2196f3',
  Review: '#ff9800',
  Done: '#4caf50',
};

const statusLabels: Record<string, string> = {
  Todo: 'To Do',
  InProgress: 'In Progress',
  Review: 'Review',
  Done: 'Done',
};

export default function StatusChip({ status }: { status: string }) {
  const color = statusColors[status] ?? '#9e9e9e';
  return (
    <Chip compact style={{ backgroundColor: color + '20' }} textStyle={{ color, fontSize: 11 }}>
      {statusLabels[status] ?? status}
    </Chip>
  );
}
