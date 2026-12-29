import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { adminService } from '~/services/v1/admin.service';
import { ADMIN_QUERY_KEYS } from '~/common/admin-query-key';
import { QUERY_KEYS } from '~/common/com-query-key';

export const useAdminReviews = () => {
  const queryClient = useQueryClient();

  const { data: reviews = [], isLoading, refetch } = useQuery({
    queryKey: [ADMIN_QUERY_KEYS.reviews.list],
    queryFn: () => adminService.getReviews(),
  });

  const invalidateReviewQueries = () => {
    [
      [ADMIN_QUERY_KEYS.reviews.list],
      ['product-reviews'],
      ['featuredReviews'],
      [QUERY_KEYS.product.list],
      [QUERY_KEYS.product.detail],
    ].forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
  };

  const { mutateAsync: replyReview, isPending: isReplying } = useMutation({
    mutationFn: ({ id, reply }: { id: string; reply: string }) =>
      adminService.replyReview(id, reply),
    onSuccess: () => {
      toast.success('Đã gửi phản hồi đánh giá');
      invalidateReviewQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  const { mutateAsync: toggleReviewStatus, isPending: isToggling } = useMutation({
    mutationFn: (id: string) => adminService.toggleReviewStatus(id),
    onSuccess: (data: any) => {
      toast.success(data?.message);
      invalidateReviewQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  const { mutateAsync: deleteReview, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => adminService.deleteReview(id),
    onSuccess: () => {
      toast.success('Đã xóa đánh giá');
      invalidateReviewQueries();
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || e?.message);
    },
  });

  return {
    reviews,
    isLoading,
    refetch,
    replyReview,
    toggleReviewStatus,
    deleteReview,
    isReplying,
    isToggling,
    isDeleting,
  };
};
