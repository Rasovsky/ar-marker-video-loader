import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { MarkerDetectionPage } from './marker-detection.page';

import { MarkerDetectionPageRoutingModule } from './marker-detection-routing.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MarkerDetectionPageRoutingModule
  ],
  declarations: [MarkerDetectionPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MarkerDetectionPageModule {}
