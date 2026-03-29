import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from "@nestjs/common";
import { TableDataService } from "./service";
import { QueryOptionsDto } from "@/app/shared/dto/query";

@Controller()
export class TableDataController {
    constructor(private readonly tableService: TableDataService) { }
    
    @Get(':slug')
    async get(
        @Param('slug') slug: string,
        @Query() query: QueryOptionsDto
    ) {
        console.log(query);
        return this.tableService.getContent(slug, query);
    }
    
    @Get(":slug/:id")
    getOne(@Param("slug") slug: string, @Param("id") id: number) {
        return this.tableService.getOne(slug, id);
    }
    
    @Post(":slug")
    create(@Param("slug") slug: string, @Body() data: any) {
        return this.tableService.create(slug, data);
    }
    
    @Put(":slug/:id")
    update(@Param("slug") slug: string, @Param("id") id: number, @Body() data: any) {
        return this.tableService.update(slug, id, data);
    }

    @Delete(":slug/:id")
    delete(@Param("slug") slug: string, @Param("id") id: number) {
        return this.tableService.delete(slug, id);
    }
}