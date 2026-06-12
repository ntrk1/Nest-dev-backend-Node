import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class School extends Document {
    
    @Prop({
        unique: true,
        index: true
    })
    name!: string;
    @Prop({
        unique: true,
        index: true
    })
    numberInList!: number;
}


export const SchoolSchema = SchemaFactory.createForClass(School)