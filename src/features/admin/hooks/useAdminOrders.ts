import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { adminService } from '~/services/v1/admin.service';
import { ADMIN_QUERY_KEYS } from '~/common/admin-query-key';
import { QUERY_KEYS } from '~/common/com-query-key';

import type { AdminOrderQueryParams, AdminCreateOrderPayload } from '~/types';

export const useAdminOrders = (params?: AdminOrderQueryParams) => {
  const queryClient = useQueryClient();

  const { data, isLoading, refetch } = useQuery({
    queryKey: [
      ADMIN_QUERY_KEYS.orders.list,
      params?.page,
      params?.status,
      params?.startDate,
      params?.endDate,
      params?.urgentOnly,
      params?.search,
    ],
    queryFn: () => adminService.getOrders(params),
  });

  const invalidateOrderQueries = () => {
    [
      [ADMIN_QUERY_KEYS.orders.list],
      ['admin', 'orders'],
      [ADMIN_QUERY_KEYS.stats],
      [QUERY_KEYS.order.list],
      [QUERY_KEYS.order.detail],
      ['myOrders'],
      ['orderDetail'],
    ].forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
  };

  const { mutateAsync: createOrder, isPending: isCreatingOrder } = useMutation({
    mutationFn: (orderData: AdminCreateOrderPayload) => adminService.createOrder(orderData),
    onSuccess: () => {
      toast.success('Đã tạo đơn hàng mới thành công');
      invalidateOrderQueries();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || err?.message);
    },
  });

  const { mutateAsync: updateOrderStatus, isPending: isUpdatingStatus } = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      adminService.updateOrderStatus(id, status),
    onSuccess: () => {
      toast.success('Đã cập nhật trạng thái đơn hàng thành công');
      invalidateOrderQueries();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || err?.message);
    },
  });

  const { mutateAsync: updateOrder, isPending: isUpdatingOrder } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { shippingFee?: number; items?: any[]; note?: string } }) =>
      adminService.updateOrder(id, data),
    onSuccess: () => {
      toast.success('Cập nhật chi tiết đơn hàng thành công');
      invalidateOrderQueries();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || err?.message);
    },
  });

  return {
    orders: data?.items || [],
    total: data?.pagination?.total || 0,
    urgentCount: data?.urgentCount || 0,
    pagination: data?.pagination,
    isLoading,
    refetch,
    createOrder,
    isCreatingOrder,
    updateOrderStatus,
    isUpdatingStatus,
    updateOrder,
    isUpdatingOrder,
  };
};
