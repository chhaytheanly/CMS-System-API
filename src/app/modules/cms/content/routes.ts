// =================================================================>> Core Libraries
import { Routes } from "@nestjs/core";
import { ContentFieldModule } from "./content-field/module";
import { ContentTypeModule } from "./content-type/module";
import { FieldTypeModule } from "./field-type/module";
import { TableDataModule } from "./table-data/module";
import { EventStatusModule } from "./event-status/module";
import { UniversityModule } from "./university/module";


// =================================================================>> Custom Libraries

export const contentRoutes: Routes = [{
    path: '/',
    children: [
        {
            path: 'content-fields',
            module: ContentFieldModule
        },
        {
            path: 'content-types',
            module: ContentTypeModule
        },
        {
            path: 'field-types',
            module: FieldTypeModule
        },
        {
            path: 'table-datas',
            module: TableDataModule
        },
        {
            path: 'event-status',
            module: EventStatusModule
        },
        {
            path: 'university',
            module: UniversityModule
        }
    ]
}]
