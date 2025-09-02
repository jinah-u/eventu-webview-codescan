import { useMutation, useQuery } from '@tanstack/react-query';
import DrawingService from 'services/drawingService';
import { Drawing } from 'types';

const drawingService = new DrawingService();

export const useGetDrawing = () => {
  return useQuery({
    queryKey: ['drawing'],
    queryFn: async () => await drawingService.getDrawings(),
    staleTime: 0,
  });
};

export const useGetDrawingWiningList = () => {
  return useQuery({
    queryKey: ['drawing', 'winnning'],
    queryFn: async () => await drawingService.getDrawingWiningList(),
    staleTime: 0,
  });
};

export const useGetDrawingWiningById = (winingId: number) => {
  return useQuery({
    queryKey: ['drawing', 'winnning', winingId],
    queryFn: async () => await drawingService.getDrawingWiningById(winingId),
    staleTime: 0,
  });
};

export const useGetDrawingWiningUnconfirmed = () => {
  return useQuery({
    queryKey: ['drawing', 'winnning', 'unconfirmed'],
    queryFn: async () =>
      await drawingService
        .getDrawingWiningUnconfirmed()
        .then(response => {
          return response.result > 0;
        })
        .catch(() => {
          return false;
        }),
    staleTime: 0,
  });
};

export const useApplyDrawing = () => {
  return useMutation({
    mutationFn: async (param: Drawing.ApplyRequest) => await drawingService.applyDrawing(param),
  });
};

export const useDrawingCheckStock = () => {
  return useMutation({
    mutationFn: async (param: Drawing.ApplyRequest) =>
      await drawingService.checkCouponDrawingStock(param),
  });
};

export const useConfirmDrawingWining = () => {
  return useMutation({
    mutationFn: async () => await drawingService.confirmDrawingWinning(),
  });
};
