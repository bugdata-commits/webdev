CREATE TABLE `enquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`businessName` varchar(180) NOT NULL,
	`contactName` varchar(180) NOT NULL,
	`email` varchar(254),
	`phone` varchar(40),
	`businessType` varchar(180),
	`services` text NOT NULL,
	`problem` text NOT NULL,
	`outcome` text NOT NULL,
	`budget` varchar(80),
	`preferredContact` varchar(20) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `enquiries_id` PRIMARY KEY(`id`)
);
