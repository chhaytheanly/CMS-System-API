import { Controller, Post, Put, Delete, Get, Param, Body, ParseIntPipe, Query } from '@nestjs/common';
import { NavigationService } from './service';
import { CreateNavigationDto, UpdateNavigationDto } from './dto';
import Navigation from '@/app/models/cms/navigation.model';

@Controller()
export class NavigationController {
    constructor(private readonly navService: NavigationService) { }

    @Post()
    async create(@Body() body: CreateNavigationDto): Promise<Navigation> {
        return this.navService.createNavigation(body);
    }

    @Put(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateNavigationDto,
    ): Promise<Navigation> {
        return this.navService.updateNavigation(id, body);
    }

    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number) {
        await this.navService.deleteNavigation(id);
        return { message: 'Navigation deleted successfully' };
    }

    @Get(':id')
    async getById(
        @Param('id', ParseIntPipe) id: number,
        @Query('includeItems') includeItems = 'true',
    ): Promise<Navigation> {
        return this.navService.getNavigationById(id, includeItems === 'true');
    }

    @Get('/layout/:layout_id')
    async getByLayout(@Param('layout_id', ParseIntPipe) layout_id: number): Promise<Navigation[]> {
        return this.navService.getNavigationByLayout(layout_id);
    }
}