import { Module } from '@nestjs/common';
import { UniversityService } from './service';
import { UniversityController } from './controller';
import { DynamicModelProvider, SCHEMA } from '@/app/common/providers/dynamic-model.provider';

@Module({
    providers: [
        UniversityService,
        DynamicModelProvider,
        { 
            provide: SCHEMA, 
            useValue: 'cms_system_seeder' 
        },
    ],
    controllers: [UniversityController],
})
export class UniversityModule { }