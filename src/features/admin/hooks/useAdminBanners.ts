import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { adminService } from '~/services/v1/admin.service';
import { ADMIN_QUERY_KEYS } from '~/common/admin-query-key';
import { QUERY_KEYS } from '~/common/com-query-key';
import type { AdminBannerDto } from '~/types/admin.type';

export const useAdminBanners = () => {
  const queryClient = useQueryClient();

  const { data: banners = [], isLoading, refetch } = useQuery({
    queryKey: [ADMIN_QUERY_KEYS.banners.list],
    queryFn: () => adminService.getBanners(),
  });

  const invalidateBannerQueries = () => {
    [
      [ADMIN_QUERY_KEYS.banners.list],
      [QUERY_KEYS.banner.list],
      [QUERY_KEYS.trustBar.list],
      [QUERY_KEYS.showcase.detail],
      ['promoImg4'],
    ].forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
  };

  const { mutateAsync: createBanner, isPending: isCreating } = useMutation({
    mutationFn: (payload: AdminBannerDto) => adminService.createBanner(payload),
    onSuccess: () => {
      toast.success('Tạo banner mới thành công');
      invalidateBannerQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  const { mutateAsync: updateBanner, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => adminService.updateBanner(id, payload),
    onSuccess: () => {
      toast.success('Cập nhật banner thành công');
      invalidateBannerQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  const { mutateAsync: deleteBanner, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => adminService.deleteBanner(id),
    onSuccess: () => {
      toast.success('Đã xóa banner');
      invalidateBannerQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  return {
    banners,
    isLoading,
    refetch,
    createBanner,
    updateBanner,
    deleteBanner,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
