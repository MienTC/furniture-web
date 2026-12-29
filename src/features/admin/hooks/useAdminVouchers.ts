import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { adminService } from '~/services/v1/admin.service';
import { ADMIN_QUERY_KEYS } from '~/common/admin-query-key';
import { QUERY_KEYS } from '~/common/com-query-key';
import type { AdminVoucherDto } from '~/types/admin.type';

export const useAdminVouchers = () => {
  const queryClient = useQueryClient();

  const { data: vouchers = [], isLoading, refetch } = useQuery({
    queryKey: [ADMIN_QUERY_KEYS.vouchers.list],
    queryFn: () => adminService.getVouchers(),
  });

  const invalidateVoucherQueries = () => {
    [
      [ADMIN_QUERY_KEYS.vouchers.list],
      [QUERY_KEYS.voucher.list],
    ].forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
  };

  const { mutateAsync: createVoucher, isPending: isCreating } = useMutation({
    mutationFn: (payload: AdminVoucherDto) => adminService.createVoucher(payload),
    onSuccess: () => {
      toast.success('Tạo mã voucher thành công');
      invalidateVoucherQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  const { mutateAsync: updateVoucher, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<AdminVoucherDto> }) =>
      adminService.updateVoucher(id, payload),
    onSuccess: () => {
      toast.success('Cập nhật voucher thành công');
      invalidateVoucherQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  const { mutateAsync: deleteVoucher, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => adminService.deleteVoucher(id),
    onSuccess: () => {
      toast.success('Đã xóa voucher');
      invalidateVoucherQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  return {
    vouchers,
    isLoading,
    refetch,
    createVoucher,
    updateVoucher,
    deleteVoucher,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
