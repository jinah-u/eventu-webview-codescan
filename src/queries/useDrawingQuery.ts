import { useMutation, useQuery } from '@tanstack/react-query';
import DrawingService from 'services/drawingService';
import { DrawingApplyRequest } from '../types/drawing';

const drawingService = new DrawingService();

export const useGetDrawing = () => {
  return useQuery({
    queryKey: ['drawing'],
    queryFn: async () => await drawingService.getDrawings(),
    staleTime: 0,
  });
};

export const useApplyDrawing = () => {
  return useMutation({
    mutationFn: async (param: DrawingApplyRequest) => await drawingService.applyDrawing(param),
  });
};
