import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from './FileUpload';

const meta = {
  title: 'Molecules/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
  args: { 'aria-label': 'Attachments', hint: 'PDF or images, up to 5 MB', accept: '.pdf,image/*', multiple: true, maxSize: 5_000_000, style: { maxWidth: 420 } },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithFiles: Story = {
  args: { defaultValue: [new File(['x'.repeat(240_000)], 'contract.pdf', { type: 'application/pdf' }), new File(['x'.repeat(1200)], 'photo.png', { type: 'image/png' })] },
};
export const WithError: Story = { args: { error: 'Attach the signed contract.' } };
