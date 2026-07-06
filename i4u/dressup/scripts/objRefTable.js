const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.DragnDrop
	];
};
self.C3_JsPropNameTable = [
	{BACKGROUND: 0},
	{MODEL: 0},
	{DragDrop: 0},
	{bodysuit: 0},
	{sportsDress: 0},
	{tennisDress: 0},
	{translucentbodysuit: 0},
	{croptop: 0},
	{pencilskirt: 0},
	{StockingGlitter: 0},
	{stockingscyberdoll: 0},
	{ArmWarmers: 0},
	{Sprite: 0},
	{Sprite4: 0},
	{Sprite2: 0},
	{Sprite3: 0},
	{Sprite5: 0},
	{Sprite6: 0},
	{Sprite7: 0},
	{Sprite8: 0},
	{Sprite10: 0},
	{Sprite9: 0},
	{Sprite11: 0},
	{Sprite12: 0},
	{Sprite13: 0},
	{Sprite14: 0},
	{Sprite15: 0}
];

self.InstanceType = {
	BACKGROUND: class extends self.ISpriteInstance {},
	MODEL: class extends self.ISpriteInstance {},
	bodysuit: class extends self.ISpriteInstance {},
	sportsDress: class extends self.ISpriteInstance {},
	tennisDress: class extends self.ISpriteInstance {},
	translucentbodysuit: class extends self.ISpriteInstance {},
	croptop: class extends self.ISpriteInstance {},
	pencilskirt: class extends self.ISpriteInstance {},
	StockingGlitter: class extends self.ISpriteInstance {},
	stockingscyberdoll: class extends self.ISpriteInstance {},
	ArmWarmers: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Sprite4: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	Sprite3: class extends self.ISpriteInstance {},
	Sprite5: class extends self.ISpriteInstance {},
	Sprite6: class extends self.ISpriteInstance {},
	Sprite7: class extends self.ISpriteInstance {},
	Sprite8: class extends self.ISpriteInstance {},
	Sprite10: class extends self.ISpriteInstance {},
	Sprite9: class extends self.ISpriteInstance {},
	Sprite11: class extends self.ISpriteInstance {},
	Sprite12: class extends self.ISpriteInstance {},
	Sprite13: class extends self.ISpriteInstance {},
	Sprite14: class extends self.ISpriteInstance {},
	Sprite15: class extends self.ISpriteInstance {}
}