import NavigationItem from '@/app/models/cms/navigation-item.model';
import Navigation from '@/app/models/cms/navigation.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class NavigationService {

    async createNavigation(data: Partial<Navigation>): Promise<Navigation> {
        return Navigation.create(data as any);
    }

    async updateNavigation(id: number, data: Partial<Navigation>): Promise<Navigation> {
        const nav = await Navigation.findByPk(id);
        if (!nav) throw new NotFoundException('Navigation not found');
        await nav.update(data);
        return nav;
    }

    async deleteNavigation(id: number): Promise<void> {
        const nav = await Navigation.findByPk(id);
        if (!nav) throw new NotFoundException('Navigation not found');
        await nav.destroy();
    }

    async getNavigationById(id: number, includeItems = true): Promise<Navigation> {
        const nav = await Navigation.findByPk(id, {
            include: includeItems ? [NavigationItem] : [],
        });
        if (!nav) throw new NotFoundException('Navigation not found');
        return nav;
    }

    async getNavigationByLayout(layout_id: number): Promise<Navigation[]> {
        return Navigation.findAll({
            where: { layout_id },
            order: [['id', 'ASC']],
        });
    }
}