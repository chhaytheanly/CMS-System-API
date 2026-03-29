import { Module } from '@nestjs/common';
import { TableDataService } from './service';
import { TableDataController } from './controller';
import { DynamicModelProvider, SCHEMA } from '@/app/common/providers/dynamic-model.provider';

@Module({
    providers: [
        TableDataService,
        DynamicModelProvider,
        { 
            provide: SCHEMA, 
            useValue: 'cms_system_seeder' 
        },
    ],
    controllers: [TableDataController],
})
export class TableDataModule { }