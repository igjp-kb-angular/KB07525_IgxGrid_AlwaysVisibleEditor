import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { CellType, IGridKeydownEventArgs } from '@infragistics/igniteui-angular/grids/core';
import { IGX_GRID_DIRECTIVES, IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES],
})
export class Home {
  private readonly grid1 = viewChild.required<IgxGridComponent>('grid1');

  protected readonly localData = signal(
    Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      productId: 372720 + i + 1,
      productName: `HK Shirt ${i + 1}`,
      color: 'Blue',
      position: 'top',
      design: 'A',
      unitPrice: 100,
    })),
  );

  protected customKeydown(args: IGridKeydownEventArgs): void {
    const grid = this.grid1();
    const target = args.target;
    const keyboardEvt = args.event as KeyboardEvent;

    if (args.targetType === 'dataCell' && keyboardEvt.key.toLowerCase() === 'tab') {
      args.event.preventDefault();
      args.cancel = true;

      const cell = keyboardEvt.shiftKey
        ? grid.getPreviousCell(target.rowIndex, target.visibleColumnIndex, (col) => col.editable)
        : grid.getNextCell(target.rowIndex, target.visibleColumnIndex, (col) =>
            ['Product Name', 'Position', 'Design'].includes(col.header ?? ''),
          );

      // 編集用の要素 (input や select) にフォーカスを移す
      grid.navigateTo(cell.rowIndex, cell.visibleColumnIndex, (obj) => {
        obj.target.nativeElement.children[0].focus();
      });
    }
    if (args.targetType === 'dataCell' && keyboardEvt.code.toLowerCase() === 'space') {
      args.cancel = true;
      console.log('space');
    }
  }

  protected updateCell(cell: CellType, args: Event): void {
    const input = args.target as HTMLInputElement | HTMLSelectElement;
    cell.update(input.value);
  }
}
