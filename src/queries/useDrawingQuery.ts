import { useMutation, useQuery } from '@tanstack/react-query';
import DrawingService from 'services/drawingService';

const drawingService = new DrawingService();

export const useGetDrawing = () => {
  return useQuery({
    queryKey: ['drawing'],
    queryFn: async () => await drawingService.getDrawings(),
    staleTime: 0,
  });
};
