import React from 'react';
import { Input, InputNumber } from 'antd';
import { Controller, useFormContext } from 'react-hook-form';
import UWrapperInput from '~/components/ui/uwrapper-input';
import UImageUpload from '~/components/ui/uimage-upload';
import type { AdminCategoryPayload } from '~/types';

export const CategoryForm: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<AdminCategoryPayload>();

  return (
    <div className="py-2 font-sans">
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        {/* Ảnh đại diện bên trái */}
        <div className="w-full sm:w-52 shrink-0">
          <Controller
            name="image_url"
            control={control}
            render={({ field: { onChange, value } }) => (
              <UWrapperInput label="Hình ảnh danh mục" help="Tỷ lệ 1:1 rõ nét">
                <UImageUpload value={value || null} onChange={(v) => onChange(v || '')} />
              </UWrapperInput>
            )}
          />
        </div>

        {/* Thông tin bên phải */}
        <div className="flex-1 w-full flex flex-col gap-3">
          <Controller
            name="name"
            control={control}
            rules={{ required: 'Vui lòng nhập tên danh mục' }}
            render={({ field }) => (
              <UWrapperInput label="Tên danh mục" required error={errors.name?.message}>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Nhập tên danh mục (ví dụ: Sofa & Ghế, Bàn Ăn...)"
                  className="!rounded-lg !py-1.5"
                  status={errors.name ? 'error' : undefined}
                />
              </UWrapperInput>
            )}
          />

          <Controller
            name="sort_order"
            control={control}
            render={({ field }) => (
              <UWrapperInput
                label="Thứ tự hiển thị"
                help="Số nhỏ hiển thị trước trên trang chủ (1, 2, 3...)"
              >
                <InputNumber
                  min={0}
                  value={field.value ?? 0}
                  onChange={(val) => field.onChange(val ?? 0)}
                  placeholder="0"
                  className="!w-full !rounded-lg"
                />
              </UWrapperInput>
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <UWrapperInput label="Mô tả danh mục">
                <Input.TextArea
                  {...field}
                  value={field.value ?? ''}
                  rows={2}
                  placeholder="Nhập mô tả ngắn cho danh mục..."
                  className="!rounded-lg"
                />
              </UWrapperInput>
            )}
          />
        </div>
      </div>
    </div>
  );
};
