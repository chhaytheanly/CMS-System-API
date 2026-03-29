import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from "@nestjs/common";
import { QueryOptionsDto } from "@/app/shared/dto/query";
import { UniversityService } from "./service";

@Controller()
export class UniversityController {
    constructor(private readonly universityService: UniversityService) { }

    @Get(':slug')
    async get(
        @Param('slug') slug: string,
        @Query() query: QueryOptionsDto
    ) {
        console.log(query);
        return this.universityService.getContent(slug, query);
    }
    
    @Get(":slug/:id")
    getOne(@Param("slug") slug: string, @Param("id") id: number) {
        return this.universityService.getOne(slug, id);
    }
    
    @Post(":slug")
    create(@Param("slug") slug: string, @Body() data: any) {
        return this.universityService.create(slug, data);
    }
    
    @Put(":slug/:id")
    update(@Param("slug") slug: string, @Param("id") id: number, @Body() data: any) {
        return this.universityService.update(slug, id, data);
    }

    @Delete(":slug/:id")
    delete(@Param("slug") slug: string, @Param("id") id: number) {
        return this.universityService.delete(slug, id);
    }
}