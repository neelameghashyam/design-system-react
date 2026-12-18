import { File as FileIcon, Upload, X } from 'lucide-react';
import { useState, type ComponentProps, type DragEvent, type ReactNode } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useLocale, useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';

export interface RejectedFile {
  file: File;
  reason: 'type' | 'size' | 'count';
}

export interface FileUploadProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'type' | 'onChange'> {
  value?: File[];
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  /** Files that were not added, and why. */
  onReject?: (rejected: RejectedFile[]) => void;
  /** Same format as the native attribute: ".pdf,image/*". */
  accept?: string;
  multiple?: boolean;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  maxFiles?: number;
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  removeLabel?: (name: string) => string;
  rejectedText?: (rejected: RejectedFile) => string;
  locale?: string;
}

/** Whether a file matches an `accept` list such as ".pdf,image/*". */
export function accepts(file: File, accept?: string): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept.split(',').some((rule) => {
    const wanted = rule.trim().toLowerCase();
    if (wanted.startsWith('.')) return name.endsWith(wanted);
    if (wanted.endsWith('/*')) return type.startsWith(wanted.slice(0, -1));
    return type === wanted;
  });
}

function formatSize(bytes: number, locale: string): string {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;
  const power = Math.min(units.length - 1, Math.floor(Math.log(Math.max(bytes, 1)) / Math.log(1024)));
  return new Intl.NumberFormat(locale, { style: 'unit', unit: units[power], unitDisplay: 'short', maximumFractionDigits: 1 }).format(bytes / 1024 ** power);
}

/** A box to drop files on or choose them from, with the chosen files listed under it. */
export function FileUpload({
  value,
  defaultValue = [],
  onValueChange,
  onReject,
  accept,
  multiple = false,
  maxSize = Infinity,
  maxFiles = Infinity,
  label,
  hint,
  error,
  removeLabel,
  rejectedText,
  locale,
  disabled,
  className,
  style,
  ...props
}: FileUploadProps) {
  const [files, setFiles] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<RejectedFile[]>([]);
  const lang = useLocale(locale);
  const text = useText({ label, removeLabel, rejectedText }, { label: 'chooseFile', removeLabel: 'remove', rejectedText: 'fileRejected' });
  const { control, errorId, invalid } = useField({ error, ...props });

  const add = (list: FileList | null) => {
    if (!list) return;
    const limit = multiple ? maxFiles : 1;
    const kept = multiple ? [...files] : [];
    const refused: RejectedFile[] = [];
    for (const file of list) {
      if (!accepts(file, accept)) refused.push({ file, reason: 'type' });
      else if (file.size > maxSize) refused.push({ file, reason: 'size' });
      else if (kept.length >= limit) refused.push({ file, reason: 'count' });
      else kept.push(file);
    }
    setRejected(refused);
    if (refused.length) onReject?.(refused);
    setFiles(kept);
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    if (!disabled) add(event.dataTransfer.files);
  };

  return (
    <div className={cx('cu-control-wrap', className)} style={style}>
      <label
        className={cx('cu-file-upload', dragging && 'cu-file-upload--dragging', invalid && 'cu-file-upload--error', disabled && 'cu-file-upload--disabled')}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(!disabled);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {/* Covers the whole box invisibly, so it is the click, focus and drop target. */}
        <input
          type="file"
          className="cu-file-upload__input"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            add(event.target.files);
            event.target.value = '';
          }}
          {...props}
          {...control}
        />
        <Icon icon={Upload} size="lg" />
        <span className="cu-file-upload__label">{text.label}</span>
        {hint && <span className="cu-file-upload__hint">{hint}</span>}
      </label>
      {files.length > 0 && (
        <ul className="cu-file-upload__files">
          {files.map((file, index) => (
            <li key={`${file.name}-${file.lastModified}-${index}`} className="cu-file-upload__file">
              <Icon icon={FileIcon} />
              <span className="cu-file-upload__name">{file.name}</span>
              <span className="cu-file-upload__hint">{formatSize(file.size, lang)}</span>
              <button
                type="button"
                className="cu-control__button"
                aria-label={text.removeLabel(file.name)}
                disabled={disabled}
                onClick={() => setFiles(files.filter((_, i) => i !== index))}
              >
                <Icon icon={X} size="sm" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div role="status">
        {rejected.map((item, index) => (
          <span key={index} className="cu-control-error cu-file-upload__rejected">
            {text.rejectedText(item)}
          </span>
        ))}
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
