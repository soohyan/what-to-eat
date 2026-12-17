import { recipes } from '@/data/recipes';

export function GET() {
    return Response.json(recipes);
}